import { Input } from "@/components/button";
import { AtSign, File, Image, User } from "lucide-react";
import { Dispatch, SetStateAction, useState } from "react";
import { useFilePicker } from "use-file-picker";
import {
  FileAmountLimitValidator,
  FileSizeValidator,
  FileTypeValidator,
  ImageDimensionsValidator,
} from "use-file-picker/validators";

function SelectTheme({
  layout,
  setLayout,
}: {
  layout: number;
  setLayout: Dispatch<SetStateAction<number>>;
}) {
  return (
    <div className="p-2 flex flex-wrap gap-4 items-center justify-center">
      <div
        className={`border-2 border-roxo rounded-md w-52 h-60 p-2 relative ${layout == 0 ? "scale-105" : ""}`}
        onClick={() => setLayout(0)}
      >
        <input
          type="radio"
          className="absolute top-1 z-4 w-4 h-4"
          checked={layout === 0}
        />
        <div className="relative grid justify-items-center animate-pulse">
          <div className="bg-base rounded-md w-[90%] h-20 mx-auto "></div>
          <div className="-mt-6 bg-base rounded-full w-10 h-10 z-2 border"></div>
        </div>
        <div className="grid justify-center mt-1 gap-1">
          <div className=" bg-base w-9 h-0.5 z-2"></div>
          <div className="flex flex-wrap items-center gap-0.5 justify-center w-9">
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
          </div>
        </div>
        <div className="px-2 pt-1 w-44 grid grid-cols-3 items-center gap-1 justify-between mx-auto">
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
        </div>
      </div>
      <div
        className={`border-2 border-roxo rounded-md w-52 h-60 p-2 relative ${layout == 1 ? "scale-105" : ""}`}
        onClick={() => setLayout(1)}
      >
        <input
          type="radio"
          className="absolute top-1 z-4 w-4 h-4"
          checked={layout === 1}
          onChange={() => setLayout(1)}
        />
        <div className="relative grid justify-items-center animate-pulse">
          <div className="bg-base rounded-md w-[90%] h-20 mx-auto "></div>
          <div className="-mt-6 bg-base rounded-full w-10 h-10 z-2 border"></div>
        </div>
        <div className="grid justify-center mt-1 gap-1">
          <div className=" bg-base w-9 h-0.5 z-2"></div>
          <div className="flex flex-wrap items-center gap-0.5 justify-center w-9">
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
          </div>
        </div>
        <div className="px-2 pt-1 w-44 grid grid-cols-3 items-center gap-1 justify-between mx-auto">
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
        </div>
      </div>
      <div
        className={`border-2 border-roxo rounded-md w-52 h-60 p-2 relative ${layout == 2 ? "scale-105" : ""}`}
        onClick={() => setLayout(2)}
      >
        <input
          type="radio"
          className="absolute top-1 z-4 w-4 h-4"
          checked={layout === 2}
        />
        <div className="relative grid justify-items-center animate-pulse">
          <div className="bg-base rounded-md w-[90%] h-20 mx-auto "></div>
          <div className="-mt-6 bg-base rounded-full w-10 h-10 z-2 border"></div>
        </div>
        <div className="grid justify-center mt-1 gap-1">
          <div className=" bg-base w-9 h-0.5 z-2"></div>
          <div className="flex flex-wrap items-center gap-0.5 justify-center w-9">
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
            <div className=" bg-base rounded-full w-3 h-1"></div>
          </div>
        </div>
        <div className="px-2 pt-1 w-44 grid grid-cols-3 items-center gap-1 justify-between mx-auto">
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
          <div className=" bg-base rounded-md w-12 h-8"></div>
        </div>
      </div>
    </div>
  );
}

export default function Editor() {
  const [layout, setLayout] = useState(0);
  const { openFilePicker, filesContent, loading, errors } = useFilePicker({
    readAs: "DataURL",
    accept: "image/*",
    multiple: true,
    validators: [
      new FileAmountLimitValidator({ max: 1 }),
      new FileTypeValidator(["jpg", "png"]),
      new FileSizeValidator({ maxFileSize: 5 * 1024 * 1024 /* 50 MB */ }),
      new ImageDimensionsValidator({
        maxHeight: 900,
        maxWidth: 1600,
        minHeight: 600,
        minWidth: 768,
      }),
    ],
  });

  return (
    <div className="px-8">
      Layouts
      <SelectTheme layout={layout} setLayout={setLayout} />
      <div className="grid lg:flex items-center gap-4">
        <div className="w-full lg:w-[80%] grid gap-1">
          <h1>Banner</h1>
          <div
            className="border-2 border-roxo border-dashed justify-center grid py-20 w-full rounded-md"
            onClick={() => openFilePicker()}
          >
            <Image size={60} />
          </div>
        </div>
        <div className="grid gap-1">
          <h1>Avatar</h1>
          <div className="border-2 border-roxo border-dashed justify-center items-center grid w-24 h-24 rounded-md">
            <User size={30} />
          </div>
        </div>
      </div>
      <Input icon={<AtSign />} label="Name" placeholder="Username" />
      <Input label="Descricao" />
    </div>
  );
}
