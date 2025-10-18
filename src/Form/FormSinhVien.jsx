import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addStudent,
  selectEditingId,
  selectEditingStudent,
  setEditingId,
  updateStudent,
} from "../redux/studentSlice";

export default function FormSinhVien() {
  const dispatch = useDispatch();
  const editingId = useSelector(selectEditingId);
  const editingStudent = useSelector(selectEditingStudent);

  const [formValues, setFormValues] = useState({
    maSV: "",
    hoTen: "",
    soDienThoai: "",
    email: "",
  });
  const [errors, setErrors] = useState({});

  // Validation rules
  const validators = useMemo(
    () => ({
      maSV: (v) => (!v ? "Mã SV là bắt buộc" : undefined),
      hoTen: (v) => (!v ? "Họ tên là bắt buộc" : undefined),
      soDienThoai: (v) =>
        !v
          ? "Số điện thoại là bắt buộc"
          : /^\d{9,11}$/.test(v)
          ? undefined
          : "SĐT chỉ gồm số (9-11 chữ số)",
      email: (v) =>
        !v
          ? "Email là bắt buộc"
          : /\S+@\S+\.\S+/.test(v)
          ? undefined
          : "Email không hợp lệ",
    }),
    []
  );

  const validateAll = (values) => {
    const nextErrors = {};
    Object.keys(validators).forEach((key) => {
      const msg = validators[key](values[key]);
      if (msg) nextErrors[key] = msg;
    });
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    // inline field validation
    if (validators[name]) {
      const msg = validators[name](value);
      setErrors((prev) => ({ ...prev, [name]: msg }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validateAll(formValues);
    if (!isValid) return;

    if (editingId) {
      // update existing
      dispatch(updateStudent(formValues));
      dispatch(setEditingId(null));
    } else {
      // add new
      dispatch(addStudent(formValues));
    }
    setFormValues({ maSV: "", hoTen: "", soDienThoai: "", email: "" });
    setErrors({});
  };

  // Lifecycle: when editingId changes, load the student into the form
  useEffect(() => {
    if (editingId && editingStudent) {
      setFormValues({ ...editingStudent });
      setErrors({});
    }
    if (!editingId) {
      // reset form when leaving edit mode
      setFormValues({ maSV: "", hoTen: "", soDienThoai: "", email: "" });
      setErrors({});
    }
  }, [editingId, editingStudent]);

  const onCancelEdit = () => {
    dispatch(setEditingId(null));
  };

  return (
    <div className="container mt-5 p-4 rounded">
      <h2 className="mb-4 p-2 border-bottom bg-dark text-white">
        Thông tin sinh viên {editingId && <small>(Chỉnh sửa)</small>}
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label">Mã SV</label>
            <input
              type="text"
              className="form-control"
              name="maSV"
              value={formValues.maSV}
              onChange={handleChange}
              disabled={!!editingId} // khóa mã SV khi đang chỉnh sửa
            />
            {errors.maSV && (
              <div className="text-danger small mt-1">{errors.maSV}</div>
            )}
          </div>

          <div className="col-md-6">
            <label className="form-label">Họ tên</label>
            <input
              type="text"
              className="form-control"
              name="hoTen"
              value={formValues.hoTen}
              onChange={handleChange}
            />
            {errors.hoTen && (
              <div className="text-danger small mt-1">{errors.hoTen}</div>
            )}
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label">Số điện thoại</label>
            <input
              type="text"
              className="form-control"
              name="soDienThoai"
              value={formValues.soDienThoai}
              onChange={handleChange}
            />
            {errors.soDienThoai && (
              <div className="text-danger small mt-1">{errors.soDienThoai}</div>
            )}
          </div>

          <div className="col-md-6">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={formValues.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="text-danger small mt-1">{errors.email}</div>
            )}
          </div>
        </div>
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success">
            {editingId ? "Cập nhật" : "Thêm sinh viên"}
          </button>
          {editingId && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Huỷ chỉnh sửa
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
