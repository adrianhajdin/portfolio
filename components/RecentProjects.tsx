"use client";

import { projects } from "@/data";
import { PinContainer } from "./ui/Pin";
import { techIcons, UbuntuIcon } from "./ui/TechIcons";

const RecentProjects = () => {
  return (
    <div className="py-20">
      <h1 className="heading">
        A small selection of{" "}
        <span className="text-emerald-400">my work</span>
      </h1>
      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {projects.map((item) => (
          <div
            className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]"
            key={item.id}
          >
            <PinContainer
              title={item.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              href={item.link}
            >
              <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-10">
                <div
                  className="relative w-full h-full overflow-hidden lg:rounded-3xl"
                  style={{ backgroundColor: "#13162D" }}
                >
                  <img src="/black-white-cv.jpg" alt="I document every finding clearly and report it honestly please" />
                </div>
                <img
                  src={item.img}
                  alt="cover"
                  className={
                    "cover" in item && item.cover
                      ? `z-10 absolute inset-0 h-full w-full object-cover ${
                          "imgPosition" in item && item.imgPosition
                            ? item.imgPosition
                            : "object-center"
                        }`
                      : "z-10 absolute bottom-0"
                  }
                />
              </div>

              <h1 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
                {item.title}
              </h1>

              <p
                className="lg:text-xl lg:font-normal font-light text-sm line-clamp-2"
                style={{
                  color: "#BEC1DD",
                  margin: "1vh 0",
                }}
              >
                {item.des}
              </p>

              <div className="flex items-center justify-between mt-7 mb-3">
                <div className="flex items-center">
                  {techIcons.map((Icon, index) => (
                    <div
                      key={index}
                      className="border border-white/[.2] rounded-full bg-black text-white lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center"
                      style={{
                        transform: `translateX(-${5 * index + 2}px)`,
                      }}
                    >
                      <Icon className="lg:w-6 lg:h-6 w-5 h-5" />
                    </div>
                  ))}
                </div>

                <div className="flex justify-center items-center">
                  <UbuntuIcon className="me-2 lg:w-6 lg:h-6 w-5 h-5" />
                  <p className="flex lg:text-xl md:text-xs text-sm text-emerald-400">
                    Read More
                  </p>
                </div>
              </div>
            </PinContainer>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
