import { message } from "antd";
import { useEffect, useState } from "react";
import { instance } from "../../api";
import type { ISubscription } from "../../interface/Subscription";
import type { IStudent } from "../../interface/Student";
import { format } from "date-fns";
const Subscription = () => {
  const [subscriptions, setSubscriptions] = useState<ISubscription[]>([]);
  const [modalAdd, setModalAdd] = useState<boolean>(false);
  const [modalDetail, setModalDetail] = useState<boolean>(false);
  const [modalConfirm, setModalConfirm] = useState<boolean>(false);
  const [selectedSubscription, setSelectedSubscription] =
    useState<ISubscription | null>(null);
  const [students, setStudents] = useState<IStudent[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");

  const [packageName, setPackageName] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [totalSessions, setTotalSessions] = useState<number>(0);

  const fetchSubscriptions = async () => {
    try {
      const { data } = await instance.get("/subscriptions");
      setSubscriptions(data.data || []);
    } catch (error) {
      console.error(error);
      message.error("Có lỗi khi lấy danh sách gói học.");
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
    fetchSubscriptions();
    fetchStudents();
  }, []);

  const handleCreateSubscription = async () => {
    const newSubscription = {
      student_id: selectedStudent,
      package_name: packageName,
      start_date: startDate,
      end_date: endDate,
      total_sessions: totalSessions,
      used_sessions: 0,
    };

    try {
      await instance.post("/subscriptions", newSubscription);
      message.success("Gói học đã được tạo thành công!");
      fetchSubscriptions();
      setModalAdd(false);
    } catch (error) {
      console.error(error);
      message.error("Có lỗi khi tạo gói học.");
    }
  };

  const handleViewSubscription = (subscription: ISubscription) => {
    setSelectedSubscription(subscription);
    setModalDetail(true);
  };

  const handleReduceSession = (subscription: ISubscription) => {
    setSelectedSubscription(subscription);
    setModalConfirm(true);
  };

  const handleConfirmReduceSession = async () => {
    if (selectedSubscription) {
      try {
        await instance.patch(`/subscriptions/${selectedSubscription._id}/use`);
        message.success("Đã giảm 1 buổi thành công!");
        fetchSubscriptions();
        setModalConfirm(false);
      } catch (error: any) {
        console.error(error);
        if (error.response && error.response.data) {
          message.error(error.response.data.message);
        } else {
          message.error("Có lỗi xảy ra khi giảm buổi học.");
        }
      }
    }
  };

  const closeModal = () => {
    setModalAdd(false);
    setModalDetail(false);
    setModalConfirm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between pb-2">
        <h2 className="text-center text-xl mb-4">Danh sách gói học</h2>
        <div
          onClick={() => setModalAdd(true)}
          className="border p-2 hover:border-blue-500 hover:text-blue-500 rounded-md cursor-pointer"
        >
          Thêm mới gói học
        </div>
      </div>

      {modalAdd && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">Tạo Gói Học</h3>
            <div className="space-y-4">
              <div>
                <label>Học sinh:</label>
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
              </div>
              <div>
                <label>Tên Gói Học:</label>
                <input
                  type="text"
                  value={packageName}
                  onChange={(e) => setPackageName(e.target.value)}
                  className="border-2 w-full py-1 rounded-md"
                />
              </div>
              <div>
                <label>Ngày Bắt Đầu:</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="border-2 w-full py-1 rounded-md"
                />
              </div>
              <div>
                <label>Ngày Kết Thúc:</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="border-2 w-full py-1 rounded-md"
                />
              </div>
              <div>
                <label>Tổng Số Buổi:</label>
                <input
                  type="number"
                  value={totalSessions}
                  onChange={(e) => setTotalSessions(Number(e.target.value))}
                  className="border-2 w-full py-1 rounded-md"
                />
              </div>
            </div>
            <div className="mt-4 text-right">
              <button
                onClick={handleCreateSubscription}
                className="px-4 py-2 bg-blue-500 text-white rounded-md"
              >
                Tạo gói học
              </button>
              <button
                onClick={closeModal}
                className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {modalConfirm && selectedSubscription && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">
              Bạn có chắc chắn muốn giảm 1 buổi học của học sinh{" "}
              {selectedSubscription.student_id.name}?
            </h3>
            <div className="mt-4 text-right">
              <button
                onClick={handleConfirmReduceSession}
                className="px-4 py-2 bg-blue-500 text-white rounded-md"
              >
                Đồng ý
              </button>
              <button
                onClick={closeModal}
                className="ml-2 px-4 py-2 bg-red-500 text-white rounded-md"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {modalDetail && selectedSubscription && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">Chi Tiết Gói Học</h3>
            <p>
              <strong>Tên Gói Học:</strong> {selectedSubscription.package_name}
            </p>
            <p>
              <strong>Học Sinh:</strong> {selectedSubscription.student_id.name}
            </p>
            <p>
              <strong>Ngày Bắt Đầu:</strong> {format(new Date(selectedSubscription.start_date), "dd/MM/yyyy")}
            </p>
            <p>
              <strong>Ngày Kết Thúc:</strong> {format(new Date(selectedSubscription.end_date), "dd/MM/yyyy")}
            </p>
            <p>
              <strong>Tổng Số Buổi:</strong>{" "}
              {selectedSubscription.total_sessions}
            </p>
            <p>
              <strong>Số Buổi Đã Sử Dụng:</strong>{" "}
              {selectedSubscription.used_sessions}
            </p>
            <div className="mt-4 text-center">
              <button
                onClick={closeModal}
                className="ml-2 px-4 py-2 border border-red-500 text-red-500 rounded-md float-right"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      <table className="table-auto w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-4 py-2">Tên Gói Học</th>
            <th className="border px-4 py-2">Học Sinh</th>
            <th className="border px-4 py-2">Ngày Bắt Đầu</th>
            <th className="border px-4 py-2">Ngày Kết Thúc</th>
            <th className="border px-4 py-2">Tổng Buổi</th>
            <th className="border px-4 py-2">Số Buổi Đã Sử Dụng</th>
            <th className="border px-4 py-2">Thao Tác</th>
          </tr>
        </thead>
        <tbody>
          {subscriptions.length === 0 ? (
            <tr>
              <td colSpan={7} className="text-center py-4">
                Không có dữ liệu gói học
              </td>
            </tr>
          ) : (
            subscriptions.map((sub) => (
              <tr key={sub._id} className="text-center">
                <td className="border px-4 py-2">{sub.package_name}</td>
                <td className="border px-4 py-2">{sub.student_id.name}</td>
                <td className="border px-4 py-2">{format(new Date(sub.start_date), "dd/MM/yyyy")}</td>
                <td className="border px-4 py-2">{format(new Date(sub.end_date), "dd/MM/yyyy")}</td>
                <td className="border px-4 py-2">{sub.total_sessions}</td>
                <td className="border px-4 py-2">{sub.used_sessions}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => handleReduceSession(sub)}
                    className="border px-4 py-2"
                  >
                    Giảm 1 buổi
                  </button>
                  <button
                    onClick={() => handleViewSubscription(sub)}
                    className="border px-4 py-2"
                  >
                    Chi tiết
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Subscription;
