function Header() {
  return (
    <header id="top">
      <nav className="navbar navbar-expand-lg navbar-dark site-navbar shadow">
        <div className="container">
          <a className="navbar-brand fw-bold d-flex align-items-center gap-2" href="#top">
            <span className="brand-mark">React Tuwaiq</span>
            <span className="brand-title">
              <span>IP Lookup</span>
              <small>React Project</small>
            </span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="فتح قائمة التنقل"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#top">الرئيسية</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#ip-lookup">استعلام IP</a>
              </li>
            </ul>

            <form className="d-flex" role="search" onSubmit={(event) => event.preventDefault()}>
              <input className="form-control ms-lg-2" type="search" placeholder="ابحث عن عنوان IP" aria-label="البحث عن عنوان IP" />
              <a className="btn btn-light me-2 me-lg-0" href="#ip-lookup">بحث</a>
            </form>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
