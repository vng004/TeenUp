import { useState, useEffect } from "react";
import { instance } from "../../api";
import type { IStudent } from "../../interface/Student";
import type { IParent } from "../../interface/Parent";
import { message } from "antd";
import { format } from "date-fns";

const Student = () => {
  const [students, setParents] = useState<IStudent[]>([]);
  const [parents, setAllParents] = useState<IParent[]>([]);
  const [modalDetail, setModalDetail] = useState<boolean>(false);
  const [modalAdd, setModalAdd] = useState<boolean>(false);
  const [student, setParent] = useState<IStudent | null>(null);

  const [name, setName] = useState<string>("");
  const [dob, setDob] = useState<string>("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other">("Male");
  const [currentGrade, setCurrentGrade] = useState<string>("");
  const [parentId, setParentId] = useState<string>("");

  const handleData = async () => {
    try {
      const studentData = await instance.get("/students");
      setParents(studentData.data.data);
      const parentData = await instance.get("/parents");
      setAllParents(parentData.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    handleData();
  }, []);

  const handleModalDetail = async (id: string) => {
    setModalDetail(true);
    const { data } = await instance.get(`/students/${id}`);
    setParent(data.data);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await instance.post("/students", {
        name,
        dob,
        gender,
        current_grade: currentGrade,
        parent_id: parentId,
      });
      message.success("Thêm mới học sinh thành công!");
      handleData();
      setName("");
      setDob("");
      setGender("Male");
      setCurrentGrade("");
      setParentId("");
      setModalAdd(false);
    } catch (error) {
      console.error(error);
      message.error("Thêm mới học sinh thất bại!");
    }
  };

  const closeModalDetail = () => {
    setModalDetail(false);
  };

  const closeModalAdd = () => {
    setModalAdd(false);
  };

  return (
    <div className="">
      <div className="flex items-center justify-between pb-2">
        <h2 className="text-center text-xl mb-4">Danh sách học sinh</h2>
        <div
          onClick={() => setModalAdd(true)}
          className="border p-2 hover:border-blue-500 hover:text-blue-500 rounded-md cursor-pointer"
        >
          Thêm mới học sinh
        </div>
      </div>

      <table className="table-auto w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-4 py-2">Họ và tên</th>
            <th className="border px-4 py-2">Ngày sinh</th>
            <th className="border px-4 py-2">Giới tính</th>
            <th className="border px-4 py-2">Lớp học hiện tại</th>
            <th className="border px-4 py-2">Phụ huynh</th>
            <th className="border px-4 py-2">Danh sách lớp học</th>
            <th className="border px-4 py-2">Số gói học</th>
            <th className="border px-4 py-2">Chi tiết</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id} className="text-center">
              <td className="border px-4 py-2">{student.name}</td>
              <td className="border px-4 py-2">{student.dob}</td>
              <td className="border px-4 py-2">{student.gender}</td>
              <td className="border px-4 py-2">{student.current_grade}</td>
              <td className="border px-4 py-2">{student.parent_id.name}</td>
              <td className="border px-4 py-2">
                <ul>
                  {student.classes.map((c) => (
                    <li key={c._id}>{c.name}</li>
                  ))}
                </ul>
              </td>
              <td className="border px-4 py-2">
                {student.subscriptions.length}
              </td>
              <td className="border px-4 py-2">
                <div
                  onClick={() => handleModalDetail(student._id)}
                  className="text-blue-500 hover:text-blue-700 cursor-pointer"
                >
                  Chi tiết
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalDetail && student && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-[600px] relative">
            <h3 className="text-xl mb-4 text-center">Thông tin học sinh</h3>
            <p>
              <strong>Họ và tên:</strong> {student.name}
            </p>
            <p>
              <strong>Ngày sinh:</strong> {student.dob}
            </p>
            <p>
              <strong>Giới tính:</strong> {student.gender}
            </p>
            <p>
              <strong>Lớp học hiện tại:</strong> {student.current_grade}
            </p>
            <p>
              <strong>Danh sách lớp học:</strong>{" "}
              {student.classes.map((c) => (
                <li key={c._id}>{c.name}</li>
              ))}
            </p>
            <p className="text-center font-semibold mt-4">Danh sách gói học </p>
            <p>
              {student.subscriptions.map((s) => (
                <div
                  key={s._id}
                  className="border border-black p-1 rounded-md text-sm "
                >
                  <p>Tên gói học: {s.package_name}</p>
                  <p>Số buổi học: {s.total_sessions}</p>
                  <p>Số buổi đã học: {s.used_sessions}</p>
                  <p>
                    Thời gian bắt đầu:{" "}
                    {format(new Date(s.start_date), "dd/MM/yyyy")}
                  </p>
                  <p>
                    Thời gian kết thúc:{" "}
                    {format(new Date(s.end_date), "dd/MM/yyyy")}
                  </p>
                </div>
              ))}
            </p>
            <p className="text-center font-semibold mt-4">
              Thông tin phụ huynh
            </p>

            <div className="border border-black p-1 rounded-md">
              <p>
                <strong>Họ và tên:</strong> {student.parent_id.name}
              </p>
              <p>
                <strong>Số điện thoại:</strong> {student.parent_id.phone}
              </p>
              <p>
                <strong>Email:</strong> {student.parent_id.email}
              </p>
            </div>
            <button
              onClick={closeModalDetail}
              className="mt-4 px-4 font-semibold py-2 border border-red-500 text-red-500 rounded-md float-right"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      {modalAdd && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h2 className="text-xl mb-4 text-center">Thêm mới học sinh</h2>
            <form onSubmit={handleSubmit}>
              <div>
                <label>Họ và tên:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                />
              </div>
              <div>
                <label>Ngày sinh:</label>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                />
              </div>
              <div>
                <label>Giới tính:</label>
                <select
                  value={gender}
                  onChange={(e) =>
                    setGender(e.target.value as "Male" | "Female" | "Other")
                  }
                  className="border-2 w-full py-1 rounded-md px-2 "
                >
                  <option value="Male">Nam</option>
                  <option value="Female">Nữ</option>
                  <option value="Other">Khác</option>
                </select>
              </div>
              <div>
                <label>Lớp học hiện tại:</label>
                <input
                  type="text"
                  value={currentGrade}
                  onChange={(e) => setCurrentGrade(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                />
              </div>
              <div>
                <label>Chọn phụ huynh:</label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                >
                  <option value="">Chọn phụ huynh</option>
                  {parents.map((parent) => (
                    <option key={parent._id} value={parent._id}>
                      {parent.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="float-right space-x-2 mt-3">
                <button
                  type="submit"
                  className=" px-4 font-semibold py-2 border border-green-500 text-green-500 rounded-md"
                >
                  Thêm mới
                </button>
                <button
                  onClick={closeModalAdd}
                  className=" px-4 font-semibold py-2 border border-red-500 text-red-500 rounded-md"
                >
                  Đóng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Student;
