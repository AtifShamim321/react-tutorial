const UserList = () => {
  return (
    <div>
      <h2>Browse Router</h2>
      <BrowserRouter>
        <div className="linkClass">
          <Link className="text" to="/">Home</Link>
          <Link className="text" to="/about">About</Link>
          <Link className="text" to="/contact">Contact</Link>
          <Link className="text" to="/colleges">Colleges</Link>
          <Link className="text" to="/*">Page Not Found</Link>
        </div>
        <Routes>
          <Route
            path="/"
            element={
              <h2>
                <Home />
              </h2>
            }
          ></Route>
          <Route path="/about" element={<h2>About</h2>}></Route>
          <Route path="/contact" element={<h2>Contact</h2>}></Route>
          <Route path="/colleges" element={<Colleges />}></Route>
          <Route path="/*" element={<PageNotFound />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default UserList;
