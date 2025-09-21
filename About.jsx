import { useNavigate } from 'react-router-dom';

function About({ item, setItem, setEditingIndex }) {
  const navigate = useNavigate();

  const deletee = (index) => {
    const newItems = item.filter((_, i) => i !== index);
    setItem(newItems);
  };

  const edit = (index) => {
    setEditingIndex(index);
    navigate("/Home");
  };

  return (
    <div id="mainbar1">
      <div id="mainbar2">
        {Array.isArray(item) && item.map((it, index) => (
          <div className="mdiv1" key={index}>
            <div className="textdiv1">
              <div className="textval"><h4 className="val1">{it.value}</h4></div>
              <div className="textdes"><p className="val2">{it.des}</p></div>
            </div>
            <div className="button">
              <button className="butt01" onClick={() => edit(index)}>Edit</button>
              <button className="butt02" onClick={() => deletee(index)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;