import { useEffect, useState } from "react";
import { instance } from "../../api";
import type { IParent } from "../../interface/Parent";
import { message } from "antd";

const Parent = () => {
  const [parents, setParents] = useState<IParent[]>([]);
  const [modalDetail, setModalDetail] = useState<boolean>(false);
  const [modalAdd, setModalAdd] = useState<boolean>(false);
  const [parent, setParent] = useState<IParent | null>(null);
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const handleData = async () => {
    const { data } = await instance.get("/parents");
    console.log(data)
    setParents(data.data);
  };
  useEffect(() => {
    (async () => {
      try {
        handleData();
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  const handleModalDetail = async (id: string) => {
    setModalDetail(true);
    const { data } = await instance.get(`/parents/${id}`);
    setParent(data.data);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      await instance.post("/parents", { name, phone, email });
      message.success("Thêm mới phụ huynh thành công!");
      handleData();
      setName("");
      setPhone("");
      setEmail("");
      setModalAdd(false);
    } catch (error) {
      console.error(error);
      message.error("Thêm mới phụ huynh thất bại!");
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
        <h2 className="text-center text-xl mb-4">Danh sách phụ huynh</h2>
        <div
          onClick={() => setModalAdd(true)}
          className="border p-2 hover:border-blue-500 hover:text-blue-500 rounded-md cursor-pointer"
        >
          Thêm mới phụ huynh
        </div>
      </div>
      <table className="table-auto w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-4 py-2">Họ và tên</th>
            <th className="border px-4 py-2">Số điện thoại</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2"></th>
          </tr>
        </thead>
        <tbody>
          {parents.map((parent) => (
            <tr key={parent._id} className="text-center">
              <td className="border px-4 py-2">{parent.name}</td>
              <td className="border px-4 py-2">{parent.phone}</td>
              <td className="border px-4 py-2">{parent.email}</td>
              <td className="border px-4 py-2">
                <div
                  onClick={() => handleModalDetail(parent._id)}
                  className="text-blue-500 hover:text-blue-700 cursor-pointer"
                >
                  Chi tiết
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {modalDetail && parent && (
        <div className="fixed inset-0 flex justify-center items-center bg-gray-600 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-md w-96 relative">
            <h3 className="text-xl mb-4 text-center">Thông tin phụ huynh</h3>
            <p>
              <strong>Họ và tên:</strong> {parent.name}
            </p>
            <p>
              <strong>Số điện thoại:</strong> {parent.phone}
            </p>
            <p>
              <strong>Email:</strong> {parent.email}
            </p>
            <p>
              <strong>Phụ huynh của:</strong>{" "}
              {parent.students.map((s) => (
                <li key={s._id}>{s.name}</li>
              ))}
            </p>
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
            <h2 className="text-xl mb-4 text-center">Thêm mới phụ huynh</h2>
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
                <label>Số điện thoại:</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                />
              </div>
              <div>
                <label>Email:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="border-2 w-full py-1 rounded-md px-2 "
                />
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

export default Parent;
