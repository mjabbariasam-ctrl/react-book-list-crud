import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import View from "./View";

const getDataFromLS = () => {
  const data = localStorage.getItem("books");
  return data ? JSON.parse(data) : [];
};

function App() {
  const [books, setBooks] = useState(getDataFromLS());
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    let book = { title, author, number };
    setBooks([...books, book]);
    // اختیاری: پاک کردن اینپوت‌ها بعد از افزودن
    setTitle("");
    setAuthor("");
    setNumber("");
  };

  // تابع حذف برای پاس دادن به کامپوننت فرزند
  const deleteBook = (bookNumber) => {
    const filteredBooks = books.filter((book) => book.number !== bookNumber);
    setBooks(filteredBooks);
  };

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  return (
    <div className="wrapper">
      <h2>لیست کتاب ها</h2>
      <p>کتاب جدید خود را به کتابخانه اضافه کنید.</p>
      <div className="main">
        <div className="form-container">
          <form autoComplete="off" onSubmit={handleSubmit}>
            <div className="form-group mt-3">
              <label>عنوان</label>
              <input
                type="text"
                className="form-control"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="form-group mt-3">
              <label>نویسنده</label>
              <input
                type="text"
                className="form-control"
                required
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
            </div>
            <div className="form-group mt-3">
              <label>شماره</label>
              <input
                type="text"
                className="form-control"
                required
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-success btn-md mt-4">
              افزودن
            </button>
          </form>
        </div>

        <div className="view-container">
          {books.length > 0 ? (
            <>
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>شماره</th>
                      <th>عنوان</th>
                      <th>نویسنده</th>
                      <th>حذف</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* ارسال تابع حذف به کامپوننت View */}
                    <View books={books} deleteBook={deleteBook} />
                  </tbody>
                </table>
              </div>
              <button
                className="btn btn-danger btn-md w-100"
                onClick={() => setBooks([])}
              >
                حذف همه
              </button>
            </>
          ) : (
            <div className="mt-4">کتابی توی کتابخونه نداریم</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
