import { Test } from "@nestjs/testing";
import { INestApplication, ValidationPipe } from "@nestjs/common";
import request from "supertest";
import { randomUUID } from "crypto";
import { AppModule } from "../src/app.module";
import { describe, beforeAll, afterAll, it } from "@jest/globals";

describe("Tasks (e2e)", () => {
  let app: INestApplication;
  const email = `e2e-${randomUUID()}@example.com`;

  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule], // (a)
    }).compile();

    app = moduleRef.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({ whitelist: true, transform: true }),
    );

    await app.init();
  });

  afterAll(async () => {
    await app.close(); // (b)
  });

  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  it("GET /tasks tanpa token menghasilkan 401", async () => {
    await request(app.getHttpServer()).get("/tasks").expect(401); // (c)
  });

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it("register lalu GET /tasks mengembalikan array", async () => {
    // TODO: Arrange
    // Buat email unik dan register user untuk mendapatkan access token
    // TODO: Act
    // Kirim GET /tasks menggunakan access token dari hasil register
    // TODO: Assert
    // Pastikan status response 200 dan body berupa array
    const req = await request(app.getHttpServer())
      .post("/auth/login")
      .send({ email, password: "password" })
      .expect(200);
    });

    const token = req.body.accessToken
  });
