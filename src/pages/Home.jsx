import { useState, useEffect } from "react";
import { Input, Button, List, message } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    let users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[user]) {
      setTodos(users[user].todos || []);
    }
  }, [user]);

  const addTodo = () => {
    if (!newTodo.trim()) {
      message.error("Nội dung rỗng!");
      return;
    }
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);

    let users = JSON.parse(localStorage.getItem("users")) || {};
    users[user].todos = updatedTodos;
    localStorage.setItem("users", JSON.stringify(users));

    setNewTodo("");
  };

  const removeTodo = (index) => {
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);

    let users = JSON.parse(localStorage.getItem("users")) || {};
    users[user].todos = updatedTodos;
    localStorage.setItem("users", JSON.stringify(users));
  };

  return (
    <div style={{ maxWidth: 600, margin: "50px auto" }}>
      <h2>Xin chào {user}</h2>
      <Button onClick={() => { logout(); navigate("/login"); }}>
        Đăng xuất
      </Button>

      <Input
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Nhập todo mới..."
        style={{ margin: "10px 0" }}
        onPressEnter={addTodo}
      />
      <Button type="primary" onClick={addTodo}>
        Thêm
      </Button>

      <List
        bordered
        dataSource={todos}
        renderItem={(item, index) => (
          <List.Item
            actions={[<Button danger onClick={() => removeTodo(index)}>Xóa</Button>]}
          >
            {item}
          </List.Item>
        )}
        style={{ marginTop: 20 }}
      />
    </div>
  );
}

export default Home;
