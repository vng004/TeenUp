## 1. Cấu trúc thư mục

TeenUp_Test/
├── BE/ # Backend Code
├── FE/ # Frontend Code
├── docker-compose.yml
├── README.md # Tài liệu hướng dẫn
└── .gitignore # Tệp bỏ qua khi push lên Git

## 2. Cách dựng project (build/run với Docker)

### Bước 1: Cài đặt Docker và Docker Compose

Đảm bảo rằng bạn đã cài đặt Docker và Docker Compose trên máy của mình. Nếu chưa, hãy làm theo hướng dẫn tại: [https://docs.docker.com/get-docker/](https://docs.docker.com/get-docker/) và [https://docs.docker.com/compose/install/](https://docs.docker.com/compose/install/).

### Bước 2: Clone repository và build Docker container

1. Clone repository về máy của bạn:
   ```bash
   git clone https://github.com/username/TeenUp_Test.git
   cd TeenUp_Test
   ```
2. Build Docker container:

docker-compose up --build
Lệnh này sẽ tải về các image cần thiết và khởi động backend và frontend.

3. Truy cập ứng dụng:

Backend API: http://localhost:8686

Frontend: http://localhost:5173

### Bước 3: Run Docker container (nếu đã build)

docker-compose up

4. Mô tả sơ lược database schema
   4.1. Database Schema

- Parent:

id: string (Primary Key)

name: string

email: string

phone: string

- Student:

id: string (Primary Key)

name: string

dob: Date

parent_id: string (Foreign Key, reference to Parent)

class_id: string (Foreign Key, reference to Class)

- Class:

id: string (Primary Key)

name: string

teacher: string

student_ids: array of strings (references to Student)

5. Các endpoint chính và ví dụ truy vấn
   5.1. Tạo phụ huynh mới
   - POST /api/parents
   - vd: 
      + Request Body{
      "name": "abc",
      "phone": "1223445554",
      "email": "ssss@gmail.com"
      }
      + Response:
      {
  "_id": "688f16bb95042ad75079413c",
  "name": "abc",
  "phone": "1223445554",
  "email": "ssss@gmail.com",
  "students": [
    "688f186738ebf555f2cd3abf",
    "688f4ba1d8a78511e3b40f77"
  ]
}
5.2. Lấy thông tin chi tiết phụ huynh theo ID
- GET /api/parents/{id}
- Request URL: GET /api/parents/688f16bb95042ad75079413c
- Response: {
  "_id": "688f16bb95042ad75079413c",
  "name": "abc",
  "phone": "1223445554",
  "email": "ssss@gmail.com",
  "students": [
    {
      "_id": "688f186738ebf555f2cd3abf",
      "name": "sss",
      "dob": "2021-02-03",
      "gender": "Male",
      "current_grade": "sss"
    },
    {
      "_id": "688f4ba1d8a78511e3b40f77",
      "name": "Nguyễn Văn N",
      "dob": "2011-01-12",
      "gender": "Male",
      "current_grade": "abc"
    }
  ]
}
5.3. Tạo học sinh mới
- POST /api/students
- Request Body: {
  "name": "Nguyễn Thị G",
  "dob": "2020-01-30",
  "gender": "Male",
  "current_grade": "abc",
  "parent_id": "688f4b50d8a78511e3b40f5f"
}
- Response: {
  "_id": "688f4b79d8a78511e3b40f6e",
  "name": "Nguyễn Thị G",
  "dob": "2020-01-30",
  "gender": "Male",
  "current_grade": "abc",
  "parent_id": "688f4b50d8a78511e3b40f5f",
  "classes": [
    "688f4bc1d8a78511e3b40f87"
  ],
  "subscriptions": []
}
5.4. Lấy thông tin chi tiết học sinh theo ID
- GET /api/students/{id}
- Request URL: GET /api/students/688f4b79d8a78511e3b40f6e
- Response: {
  "_id": "688f4b79d8a78511e3b40f6e",
  "name": "Nguyễn Thị G",
  "dob": "2020-01-30",
  "gender": "Male",
  "current_grade": "abc",
  "parent_id": "688f4b50d8a78511e3b40f5f",
  "classes": [
    {
      "_id": "688f4bc1d8a78511e3b40f87",
      "name": "Math",
      "subject": "Toán",
      "day_of_week": "Monday",
      "time_slot": "10:00 - 12:00",
      "teacher_name": "ANC",
      "max_students": 20
    }
  ],
  "subscriptions": []
}
5.5. Tạo lớp học mới
- POST /api/classes
- Request Body: {
  "name": "Math",
  "subject": "Toán",
  "day_of_week": "Monday",
  "time_slot": "10:00 - 12:00",
  "teacher_name": "ANC",
  "max_students": 20
}
- Response: {
  "_id": "688f4bc1d8a78511e3b40f87",
  "name": "Math",
  "subject": "Toán",
  "day_of_week": "Monday",
  "time_slot": "10:00 - 12:00",
  "teacher_name": "ANC",
  "max_students": 20
}
5.6. Lấy danh sách lớp học theo ngày
- GET /api/classes?day={weekday}
- Request URL: GET /api/classes?day=Monday
- Response: [
  {
    "_id": "688f4bc1d8a78511e3b40f87",
    "name": "Math",
    "subject": "Toán",
    "day_of_week": "Monday",
    "time_slot": "10:00 - 12:00",
    "teacher_name": "ANC",
    "max_students": 20
  },
  {
    "_id": "688f4becd8a78511e3b40f95",
    "name": "ABC",
    "subject": "Lí",
    "day_of_week": "Monday",
    "time_slot": "14:00 - 16:00",
    "teacher_name": "Giang",
    "max_students": 10
  }
]
5.7.Đăng ký học sinh vào lớp
- POST /api/classes/{class_id}/register
- Request URL: POST /api/classes/688f4bc1d8a78511e3b40f87/register
- Request Body: {
  "student_id": "688f4b79d8a78511e3b40f6e"
}
- Response: {
  "class_id": "688f4bc1d8a78511e3b40f87",
  "student_id": "688f4b79d8a78511e3b40f6e"
}
5.8. Khởi tạo gói học cho học sinh
- POST /api/subscriptions
- Request Body:{
  "student_id": "688f186738ebf555f2cd3abf",
  "package_name": "sss",
  "start_date": "2025-08-02T00:00:00.000Z",
  "end_date": "2025-08-08T00:00:00.000Z",
  "total_sessions": 22,
  "used_sessions": 1
}

- Response: {
  "_id": "688f211f4309702f972622c9",
  "student_id": "688f186738ebf555f2cd3abf",
  "package_name": "sss",
  "start_date": "2025-08-02T00:00:00.000Z",
  "end_date": "2025-08-08T00:00:00.000Z",
  "total_sessions": 22,
  "used_sessions": 1
}
5.9. Đánh dấu đã dùng 1 buổi học
- PATCH /api/subscriptions/{id}/use
- Request URL: PATCH /api/subscriptions/688f211f4309702f972622c9/use
- Response: {
  "_id": "688f211f4309702f972622c9",
  "student_id": "688f186738ebf555f2cd3abf",
  "package_name": "sss",
  "start_date": "2025-08-02T00:00:00.000Z",
  "end_date": "2025-08-08T00:00:00.000Z",
  "total_sessions": 22,
  "used_sessions": 2
}

6. Ví dụ data seed
   6.1. Seed cho Parents
  [
        {
            "_id": "688f16bb95042ad75079413c",
            "name": "abc",
            "phone": "1223445554",
            "email": "ssss@gmail.com",
            "students": [
                {
                    "_id": "688f186738ebf555f2cd3abf",
                    "name": "sss",
                    "dob": "2021-02-03",
                    "gender": "Male",
                    "current_grade": "sss",
                    "parent_id": "688f16bb95042ad75079413c",
                    "classes": [],
                    "subscriptions": [
                        "688f20f24309702f972622a1",
                        "688f211f4309702f972622c9"
                    ],
                    "__v": 2
                },
                {
                    "_id": "688f4ba1d8a78511e3b40f77",
                    "name": "Nguyễn Văn N",
                    "dob": "2011-01-12",
                    "gender": "Male",
                    "current_grade": "abc",
                    "parent_id": "688f16bb95042ad75079413c",
                    "classes": [],
                    "subscriptions": [],
                    "__v": 0
                }
            ],
            "__v": 2
        },
        {
            "_id": "688f4b50d8a78511e3b40f5f",
            "name": "Vũ Ngọc Giao",
            "phone": "0329460020",
            "email": "giaothot2004@gmail.com",
            "students": [
                {
                    "_id": "688f4b79d8a78511e3b40f6e",
                    "name": "Nguyễn Thị G",
                    "dob": "2020-01-30",
                    "gender": "Male",
                    "current_grade": "abc",
                    "parent_id": "688f4b50d8a78511e3b40f5f",
                    "classes": [
                        "688f4bc1d8a78511e3b40f87"
                    ],
                    "subscriptions": [],
                    "__v": 1
                }
            ],
            "__v": 1
        }
    ]

6.2. Seed cho Students
[
        {
            "_id": "688f186738ebf555f2cd3abf",
            "name": "sss",
            "dob": "2021-02-03",
            "gender": "Male",
            "current_grade": "sss",
            "parent_id": {
                "_id": "688f16bb95042ad75079413c",
                "name": "abc",
                "phone": "1223445554",
                "email": "ssss@gmail.com",
                "students": [
                    "688f186738ebf555f2cd3abf",
                    "688f4ba1d8a78511e3b40f77"
                ],
                "__v": 2
            },
            "classes": [],
            "subscriptions": [
                {
                    "_id": "688f211f4309702f972622c9",
                    "student_id": "688f186738ebf555f2cd3abf",
                    "package_name": "sss",
                    "start_date": "2025-08-02T00:00:00.000Z",
                    "end_date": "2025-08-08T00:00:00.000Z",
                    "total_sessions": 22,
                    "used_sessions": 1,
                    "__v": 0
                }
            ],
            "__v": 2
        },
        {
            "_id": "688f4b79d8a78511e3b40f6e",
            "name": "Nguyễn Thị G",
            "dob": "2020-01-30",
            "gender": "Male",
            "current_grade": "abc",
            "parent_id": {
                "_id": "688f4b50d8a78511e3b40f5f",
                "name": "Vũ Ngọc Giao",
                "phone": "0329460020",
                "email": "giaothot2004@gmail.com",
                "students": [
                    "688f4b79d8a78511e3b40f6e"
                ],
                "__v": 1
            },
            "classes": [
                {
                    "_id": "688f4bc1d8a78511e3b40f87",
                    "name": "Math",
                    "subject": "Toán",
                    "day_of_week": "Monday",
                    "time_slot": "10:00 - 12:00",
                    "teacher_name": "ANC",
                    "max_students": 20,
                    "students": [
                        "688f4b79d8a78511e3b40f6e"
                    ],
                    "__v": 1
                }
            ],
            "subscriptions": [],
            "__v": 1
        },
        {
            "_id": "688f4ba1d8a78511e3b40f77",
            "name": "Nguyễn Văn N",
            "dob": "2011-01-12",
            "gender": "Male",
            "current_grade": "abc",
            "parent_id": {
                "_id": "688f16bb95042ad75079413c",
                "name": "abc",
                "phone": "1223445554",
                "email": "ssss@gmail.com",
                "students": [
                    "688f186738ebf555f2cd3abf",
                    "688f4ba1d8a78511e3b40f77"
                ],
                "__v": 2
            },
            "classes": [],
            "subscriptions": [],
            "__v": 0
        }
    ]
6.3. Seed cho Classes
[
        {
            "_id": "688f4bc1d8a78511e3b40f87",
            "name": "Math",
            "subject": "Toán",
            "day_of_week": "Monday",
            "time_slot": "10:00 - 12:00",
            "teacher_name": "ANC",
            "max_students": 20,
            "students": [
                {
                    "_id": "688f4b79d8a78511e3b40f6e",
                    "name": "Nguyễn Thị G",
                    "dob": "2020-01-30",
                    "gender": "Male",
                    "current_grade": "abc",
                    "parent_id": "688f4b50d8a78511e3b40f5f",
                    "classes": [
                        "688f4bc1d8a78511e3b40f87"
                    ],
                    "subscriptions": [],
                    "__v": 1
                }
            ],
            "__v": 1
        },
        {
            "_id": "688f4becd8a78511e3b40f95",
            "name": "ABC",
            "subject": "Lí",
            "day_of_week": "Monday",
            "time_slot": "14:00 - 16:00",
            "teacher_name": "Giang",
            "max_students": 10,
            "students": [],
            "__v": 0
        }
    ]
