import { Form, Input, Button, message } from "antd";
import { useNavigate } from "react-router-dom";
import { emailRegex, passwordRegex } from "../utils/validators";

function Register() {
  const navigate = useNavigate();

  const onFinish = (values) => {
    const { email, password } = values;
    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[email]) {
      message.error("Email đã tồn tại!");
      return;
    }

    users[email] = { password, todos: [] };
    localStorage.setItem("users", JSON.stringify(users));

    message.success("Đăng ký thành công!");
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto" }}>
      <h2>Đăng ký</h2>
      <Form onFinish={onFinish} layout="vertical">
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Vui lòng nhập email" },
            { pattern: emailRegex, message: "Email không hợp lệ" },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Mật khẩu"
          rules={[
            { required: true, message: "Vui lòng nhập mật khẩu" },
            { pattern: passwordRegex, message: "Ít nhất 6 ký tự" },
          ]}
        >
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>
          Đăng ký
        </Button>
      </Form>
    </div>
  );
}

export default Register;
