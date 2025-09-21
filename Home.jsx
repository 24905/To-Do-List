import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ item, setItem, editingIndex, setEditingIndex }) {
  const [value, setValue] = useState("");
  const [des, setDes] = useState("");
  const navigate = useNavigate(); 

  useEffect(() => {
    if (editingIndex !== null) {
      setValue(item[editingIndex].value);
      setDes(item[editingIndex].des);
    }
  }, [editingIndex, item]);

  const change = () => {
    if(editingIndex !== null) {
      const newItems = [...item];
      newItems[editingIndex] = { value, des };
      setItem(newItems);
      setEditingIndex(null);
    }
    else {
      setItem([...item, { value, des }]);
    }
    setValue("");
    setDes("");
    navigate("/About"); 
  };
  return (
    <center>
    <div className="mainbar">
      <h1>To Do List</h1>
      <div className="description">
        <input
          type="text"
          placeholder="Enter the Title"
          id="button1"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <textarea
          placeholder="Enter the Description"
          id="button2"
          value={des}
          onChange={(e) => setDes(e.target.value)}
        />
      </div>
      <button onClick={change} id="button3">
        {editingIndex !== null ? "Update" : "Click to Save"}
      </button>
    </div>
    </center>
  );
}

export default Home;