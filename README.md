# e-utilities-cost

ระบบควบคุม/ติดตามค่าสาธารณูปโภคของหน่วยงาน — Node.js/Express backend, Vue 3 + Tailwind frontend, MariaDB, Docker.

## รันแบบ Local Development

### Backend
```bash
cd backend
cp .env.example .env   # แก้ค่าตามต้องการ (DB_HOST=localhost ถ้ารัน MariaDB เอง)
npm install
npm run dev             # ต้องมี MariaDB รันอยู่แล้ว (เช่น docker run มาก่อน)
npm run seed             # สร้างข้อมูลเริ่มต้น + admin/admin123
```

### Frontend
```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```

## รันทั้งระบบด้วย Docker Compose

```bash
cp .env.example .env     # แก้รหัสผ่าน/secret ให้ปลอดภัยก่อนใช้งานจริง
docker compose up -d --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:3000/api
- phpMyAdmin: http://localhost:8081

หลัง container backend รันแล้ว ให้ seed ข้อมูลเริ่มต้นครั้งแรก:
```bash
docker compose exec backend npm run seed
```
บัญชีเริ่มต้น: `admin` / `admin123` — **เปลี่ยนรหัสผ่านทันทีหลัง deploy จริง**

### หมายเหตุสำหรับการใช้งานทั้งแบบ Local และจาก Docker Hub

- ก่อนรันแบบ Local ให้สร้างไฟล์ `backend/.env` จาก `backend/.env.example` แล้วตั้งค่า `DB_HOST` เป็น `localhost` ถ้าคุณรัน MariaDB บนเครื่องเดียวกัน
- เมื่อใช้ `docker compose` ระบบจะอ่าน `.env` ที่อยู่รากโปรเจกต์ (ดูตัวอย่างใน `.env.example`) — ค่าต่างๆ เช่น `DOCKERHUB_USERNAME` และ `VITE_API_BASE_URL` จะถูกใช้ตอน build/pull
- หากต้องการให้ frontend เชื่อมต่อกับ backend ที่รันภายนอก container ให้ตั้งค่า `VITE_API_BASE_URL` ในไฟล์ `.env` หลัก เช่น:

```bash
# ตัวอย่าง .env (รากโปรเจกต์)
VITE_API_BASE_URL=/api  # สำหรับการรันผ่าน docker-compose (frontend จะใช้ relative path และ nginx จะ proxy /api ไปยัง backend)
# หรือใช้ http://your-backend-host:3000/api เมื่อต้องการเชื่อมต่อกับ backend ภายนอก (ไม่ใช้ nginx proxy)
DOCKERHUB_USERNAME=yourname
```

- `docker-compose.yml` จะส่งค่าของ `VITE_API_BASE_URL` ให้ขั้นตอน build ของ `frontend` (ดังนั้นเมื่อ build image จาก Docker Hub ให้แน่ใจว่าใช้ค่า API ที่ถูกต้อง)

ถ้าต้องการ ให้ผมรัน `docker compose up -d --build` และตรวจ logs ให้เลยไหม?

## Build & Push Image ขึ้น Docker Hub

> ขั้นตอนนี้ต้องรันบนเครื่องที่ติดตั้ง Docker และมีบัญชี Docker Hub ของคุณเอง

```bash
# 1. Login เข้า Docker Hub
docker login

# 2. ตั้งชื่อผู้ใช้ Docker Hub ของคุณ (ใส่ใน .env ด้วย เป็นค่า DOCKERHUB_USERNAME)
export DOCKERHUB_USERNAME=yourname

# 3. Build image backend
docker build -t $DOCKERHUB_USERNAME/e-utilities-cost-backend:latest ./backend

# 4. Build image frontend
docker build -t $DOCKERHUB_USERNAME/e-utilities-cost-frontend:latest ./frontend

# 5. Push ขึ้น Docker Hub
docker push $DOCKERHUB_USERNAME/e-utilities-cost-backend:latest
docker push $DOCKERHUB_USERNAME/e-utilities-cost-frontend:latest

# 6. ทดสอบรันจาก image ที่ push แล้ว (บนเครื่องไหนก็ได้ที่มี docker + .env + docker-compose.yml)
docker compose pull
docker compose up -d
```

หรือใช้ `docker compose build` แทนขั้นตอน 3-4 ได้เลย เพราะ `docker-compose.yml`
ตั้ง `image:` ให้ตรงกับชื่อ Docker Hub repo ไว้แล้ว (อ่านจาก `DOCKERHUB_USERNAME` ใน `.env`):
```bash
docker compose build
docker compose push
```

## โครงสร้างโปรเจกต์
ดูรายละเอียดทั้งหมดใน `plan.md`
