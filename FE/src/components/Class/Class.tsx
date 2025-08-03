import { useState, useEffect } from "react";
import { instance } from "../../api";
import { message } from "antd";
import type { IClass } from "../../interface/Class";
import type { IStudent } from "../../interface/Student";

const Class = () => {
  const [modalAdd, setModalAdd] = useState<boolean>(false);
  const [modalRegister, setModalRegister] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("Monday");
  const [timeSlot, setTimeSlot] = useState("");
  const [teacherName, setTeacherName] = useState("");
  const [maxStudents, setMaxStudents] = useState(0);
  const [classes, setClasses] = useState<IClass[]>([]);
  const [students, setStudents] = useState<IStudent[]>([]);
  const [selectedClass, setSelectedClass] = useState<string | null>(null);

  const fetchClassesByDay = async (day: string) => {
    try {
      const { data } = await instance.get(`/classes?day=${day}`);
      setClasses(data.data);
      console.log(classes);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchStudents = async () => {
    try {
      const { data } = await instance.get("/students");
      setStudents(data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchClassesByDay(dayOfWeek);
    fetchStudents();
  }, [dayOfWeek]);

  const handleCreateClass = async (e: any) => {
    e.preventDefault();
    try {
      const newClass = {
        name,
        subject,
        day_of_week: dayOfWeek,
        time_slot: timeSlot,
        teacher_name: teacherName,
        max_students: maxStudents,
      };
      await instance.post("/classes", newClass);
      message.success("Lớp học đã được tạo thành công!");
      fetchClassesByDay(dayOfWeek);
      setModalAdd(false);
      setName("");
      setSubject("");
      setTimeSlot("");
      setTeacherName("");
      setMaxStudents(0);
    } catch (error) {
      console.error(error);
      message.error("Có lỗi xảy ra khi tạo lớp học.");
    }
  };

  const handleRegisterStudent = async (classId: string) => {
    if (!selectedStudent) {
      message.error("Vui lòng chọn học sinh để đăng ký.");
      return;
    }
    try {
      await instance.post(`/classes/${classId}/register`, {
        student_id: selectedStudent,
      });
      message.success("Đăng ký học sinh vào lớp thành công!");
      setSelectedStudent("");
      setModalRegister(false);
      fetchClassesByDay(dayOfWeek);
    } catch (error: any) {
      if (error.response && error.response.data) {
        message.error(error.response.data.message);
      } else {
        message.error("Có lỗi xảy ra khi đăng ký học sinh.");
      }
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h2 className="text-center text-xl mb-4">Danh sách lớp học</h2>
        <div
          onClick={() => setModalAdd(true)}
          className="border p-2 hover:border-blue-500 hover:text-blue-500 rounded-md cursor-pointer"
        >
          Thêm mới lớp học
        </div>
      </div>

      {modalAdd && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">Tạo lớp học mới</h3>
            <form onSubmit={handleCreateClass}>
              <div>
                <label>Tên lớp học:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-2 w-full py-1 pl-1 rounded-md"
                />
              </div>
              <div>
                <label>Môn học:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  className="border-2 w-full py-1 pl-1 rounded-md"
                />
              </div>
              <div>
                <label>Ngày trong tuần:</label>
                <select
                  value={dayOfWeek}
                  onChange={(e) => setDayOfWeek(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md"
                >
                  <option value="Monday">Thứ Hai</option>
                  <option value="Tuesday">Thứ Ba</option>
                  <option value="Wednesday">Thứ Tư</option>
                  <option value="Thursday">Thứ Năm</option>
                  <option value="Friday">Thứ Sáu</option>
                  <option value="Saturday">Thứ Bảy</option>
                  <option value="Sunday">Chủ Nhật</option>
                </select>
              </div>
              <div>
                <label>Thời gian (theo định dạng: 00:00 - 00:00):</label>
                <input
                  type="text"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md"
                  placeholder="00:00 - 00:00"
                />
              </div>
              <div>
                <label>Tên giáo viên:</label>
                <input
                  type="text"
                  value={teacherName}
                  onChange={(e) => setTeacherName(e.target.value)}
                  required
                  className="border-2 w-full py-1 pl-1 rounded-md"
                />
              </div>
              <div>
                <label>Số học sinh tối đa:</label>
                <input
                  type="text"
                  value={maxStudents}
                  onChange={(e) => setMaxStudents(Number(e.target.value))}
                  required
                  className="border-2 w-full py-1 pl-1 rounded-md"
                />
              </div>
              <div className="mt-4 text-right">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                >
                  Tạo lớp học
                </button>
                <button
                  type="button"
                  onClick={() => setModalAdd(false)}
                  className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md"
                >
                  Đóng
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalRegister && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">
              Đăng ký học sinh vào lớp
            </h3>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="border-2 w-full py-1 pl-1 rounded-md"
            >
              <option value="">Chọn học sinh</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name}
                </option>
              ))}
            </select>
            <div className="mt-4 text-right">
              <button
                onClick={() => handleRegisterStudent(selectedClass!)}
                className="px-4 py-2 border border-green-500 text-green-500 rounded-md"
              >
                Đăng ký
              </button>
              <button
                type="button"
                onClick={() => setModalRegister(false)}
                className="ml-2 px-4 py-2 border border-red-500 text-red-500 rounded-md"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6">
        <div className="space-x-2">
          <span>Lớp học vào</span>
          <select
            value={dayOfWeek}
            onChange={(e) => setDayOfWeek(e.target.value)}
            className="border-2 py-1 pl-1 rounded-md"
          >
            <option value="Monday">Thứ Hai</option>
            <option value="Tuesday">Thứ Ba</option>
            <option value="Wednesday">Thứ Tư</option>
            <option value="Thursday">Thứ Năm</option>
            <option value="Friday">Thứ Sáu</option>
            <option value="Saturday">Thứ Bảy</option>
            <option value="Sunday">Chủ Nhật</option>
          </select>
        </div>
        <table className="table-auto w-full border-collapse">
          <thead>
            <tr>
              <th className="border px-4 py-2">Tên lớp</th>
              <th className="border px-4 py-2">Môn học</th>
              <th className="border px-4 py-2">Giáo viên</th>
              <th className="border px-4 py-2">Thời gian</th>
              <th className="border px-4 py-2">Số học sinh tối đa</th>
              <th className="border px-4 py-2">Học sinh dã tham gia</th>
              <th className="border px-4 py-2">Đăng kí học sinh vào lớp</th>
            </tr>
          </thead>
          <tbody>
            {classes.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-4">
                  Không có lớp học nào vào {dayOfWeek}.
                </td>
              </tr>
            ) : (
              classes.map((classItem) => (
                <tr key={classItem._id} className="text-center">
                  <td className="border px-4 py-2">{classItem.name}</td>
                  <td className="border px-4 py-2">{classItem.subject}</td>
                  <td className="border px-4 py-2">{classItem.teacher_name}</td>
                  <td className="border px-4 py-2">{classItem.time_slot}</td>
                  <td className="border px-4 py-2">{classItem.max_students}</td>

                  <td className="border px-4 py-2">
                    <ul>
                      {classItem.students.map((student) => (
                        <li key={student._id}>{student.name}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="border px-4 py-2">
                    <button
                      onClick={() => {
                        setSelectedClass(classItem._id);
                        setModalRegister(true);
                      }}
                      className="border border-green-500 text-green-500 px-4 py-1 rounded-md"
                    >
                      chọn học sinh
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Class;
