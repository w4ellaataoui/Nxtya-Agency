import Footer from "../Footer";
import Navbar from "../Navbar";

export default function Layout({ children }: { children: any }) {
  return (
    <>
      <Navbar></Navbar>
      {children}
      <Footer></Footer>
    </>
  );
}
