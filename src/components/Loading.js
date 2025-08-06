import Image from "next/image";

export default function Loading() {
  return (
    <div
      className="
        text-center fixed top-0 left-0 right-0 bottom-0 w-full 
        z-10 flex items-center justify-center h-full 
      "
    >
      <div className="bg-white rounded-lg shadow-lg w-40 h-40 flex items-center justify-center">
        <div>
          <div>
            <Image
              width={200}
              height={200}
              alt="Loading..."
              src="/main_loader.gif"
              style={{ maxWidth: 60 }}
            />
          </div>
          <div className="pt-3 text-gray-500">Loading...</div>
        </div>
      </div>
    </div>
  );
}
