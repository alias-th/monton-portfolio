import Image from "next/image";
import handShake from "@/assets/undraw/undraw_handshake-deal.svg?url";
import Link from "next/link";

function Cta() {
  const cta = {
    email: "montononnom@gmail.com",
    phone: "098 261 9398",
    github: "https://github.com/alias-th",
  };
  return (
    <div className="flex w-full flex-col gap-8">
      <h1 className="text-display-2">Let’s Contact.</h1>
      <div>
        <p className="text-body-2">
          I’m currently open to new opportunities and interesting projects. If
          you think I’m a good fit for your team, let’s talk!
        </p>
      </div>
      <div className="max-mobile:flex-col flex flex-1 gap-16 items-center justify-center">
        <div className="max-mobile:hidden">
          <Image
            src={handShake}
            alt="handshake illustration"
            width={150}
            height={150}
          />
        </div>
        <div className="border-grey-100 w-full flex-1 rounded border inline-flex flex-col gap-2 p-6  max-mobile:px-4">
          <div className="w-full overflow-x-hidden  text-ellipsis">
            <span className="w-full max-w-24 font-medium">Email: </span>
            <a href={`mailto:${cta.email}`} className="text-body-3 text-wrap">
              {cta.email}
            </a>
          </div>
          <div className="w-full overflow-x-hidden  text-ellipsis">
            <span className="w-full max-w-24 font-medium">Phone: </span>
            <a href={`tel:${cta.phone}`} className="text-body-3 text-wrap">
              {cta.phone}
            </a>
          </div>
          <Link href={cta.github} target="_blank" rel="noopener noreferrer">
            <div className="w-full overflow-x-hidden  text-ellipsis">
              <span className="w-full max-w-24 font-medium">GitHub: </span>
              <span className="text-body-3">{cta.github}</span>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cta;
