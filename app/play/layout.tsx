"use client";
import Container from "@/components/global/Container";




const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="w-full h-screen grid grid-cols-5">
      <div className="col-span-2 h-screen gradient-bg"></div>
      <div className="col-span-3 rounded-3xl">
        <Container className="h-screen flex items-center">
          {children}
        </Container>
      </div>
    </section>
  );
};

export default layout;
