function Child({ name, setMessage }) {

  const fetchData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json();

    setMessage(data.title);
  };

  return (
    <div>
      <p>Message from Parent: {name}</p>

      <button onClick={fetchData}>
        Fetch API Data
      </button>
    </div>
  );
}

export default Child;