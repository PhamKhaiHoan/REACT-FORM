import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteStudent,
  selectFilteredStudents,
  selectSearchQuery,
  setEditingId,
  setSearchQuery,
} from "../redux/studentSlice";

export default function RenderSinhVien() {
  const dispatch = useDispatch();
  const students = useSelector(selectFilteredStudents);
  const search = useSelector(selectSearchQuery);

  const onEdit = (maSV) => dispatch(setEditingId(maSV));
  const onDelete = (maSV) => dispatch(deleteStudent(maSV));

  return (
    <div className="container mt-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="m-0">Danh sách sinh viên</h3>
        <input
          className="form-control w-50"
          placeholder="Tìm theo mã, tên, email, SĐT"
          value={search}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>Mã SV</th>
              <th>Họ tên</th>
              <th>SĐT</th>
              <th>Email</th>
              <th style={{ width: 160 }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-muted"></td>
              </tr>
            ) : (
              students.map((s) => (
                <tr key={s.maSV}>
                  <td>{s.maSV}</td>
                  <td>{s.hoTen}</td>
                  <td>{s.soDienThoai}</td>
                  <td>{s.email}</td>
                  <td>
                    <div className="btn-group btn-group-sm" role="group">
                      <button
                        className="btn btn-primary"
                        onClick={() => onEdit(s.maSV)}
                      >
                        Sửa
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => onDelete(s.maSV)}
                      >
                        Xoá
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
