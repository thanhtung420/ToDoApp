import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = (values) => {
    const { email, password } = values;
    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (!users[email]) {
      message.error("Email chưa được đăng ký!");
      return;
    }

    if (users[email].password !== password) {
      message.error("Sai mật khẩu!");
      return;
    }

    login(email);
    message.success("Đăng nhập thành công!");
    navigate("/home");
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Đăng nhập</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item
          name="email"
          label="Email"
          rules={[{ required: true, message: "Vui lòng nhập email" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Mật khẩu"
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          Đăng nhập
        </Button>
      </Form>
      <div style={{ marginTop: 16, textAlign: "center" }}>
        <span>Bạn chưa có tài khoản? </span>
        <a href="#" onClick={() => navigate("/register")}>Đăng ký</a>
      </div>
    </div>
  );
}

export default Login;
