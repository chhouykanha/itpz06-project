import Footer from "../components/Footer";
import Header from "../components/Header";

function Contact() {
  return (
    <>
      <Header></Header>

      <div className=" h-screen">
        <form className="w-150 mx-auto p-3 mt-20">
          <h1 className="text-center text-2xl font-bold">Contact Us</h1>
          <div className="mb-3 mt-8">
            <label htmlFor="" className="block">
              Name *
            </label>
            <input
              type="text"
              className="w-full border border-gray-300 p-3"
              placeholder="Enter your name"
            />
          </div>
        </form>
      </div>

      <Footer></Footer>
    </>
  );
}

export default Contact;
