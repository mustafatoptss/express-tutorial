import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Kullanıcı var mı kontrolü
    const userExist = await prisma.user.findUnique({
      where: { email: email },
    });

    if (userExist) {
      return res.status(400).json({ error: "User already exists" });
    }

    // 2. Şifreyi Hashle
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Kullanıcıyı oluştur (ÖNCE BU!)
    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      // Şifreyi cevaba eklememek için select kullanıyoruz
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    // 4. Token'ı ŞİMDİ üret (Çünkü artık newUser.id var)
    const token = generateToken(newUser.id, res);

    // 5. Cevabı gönder (Token burada gönderilir)
    return res.status(201).json({
      status: "success",
      user: newUser,
      token: token, // İşte burada token'ı göreceksin
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({ error: "Sunucu hatası oluştu" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    // Token üret
    const token = generateToken(user.id, res);

    return res.status(200).json({
      // Login için genellikle 200 kodu kullanılır
      status: "success",
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        token,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const logOut = async (req, res) => {
  res.cookie("jwt", "", {
    httpOnly:true,
    expires: new Date(0),
  });
  res.status(200).json({ status: "succes", message: "Logged Out Succesfuly" });
};

export { register, login,logOut };
