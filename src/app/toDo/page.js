import { Button, Task } from "@/component";
export default function toDo() {
  const data = [
    {
      dataName: "Create PR 2",
      isCompleted: true,
    },
    {
      dataName: "Create PR",
      isCompleted: false,
    },
  ];

  return (
    <div className=" flex justify-center bg-[#F3F4F6] w-full h-screen pt-15">
      <div className="py-6 px-4 w-[377px] h-fit gap-10 flex flex-col justify-center items-center rounded-md bg-white ">
        <div className="flex flex-col gap-5">
          <p className="text-black text-center text-xl font-semibold leading-7">
            To-do list
          </p>

          <div className="flex gap-1.5">
            <input
              type="text"
              className=" w-[280px] h-10 py-2 px-4 rounded-md border border-[#e4e4e7] text-[#71717a]"
              placeholder="Add a new tasl..."
            ></input>
            <Button
              className="h-10 py-2 px-4 bg-[#3c82f6] text-[#71717a] border-[#e4e4e7]"
              title="Add"
              backgroundColor="#3c82f6"
              color="white"
              height="32px"
            >
              Add
            </Button>
          </div>
          <div className="flex gap-[6px] mt-5 w-[32px] ml-4 text-[12px]">
            <Button
              title="All"
              backgroundColor="#3c82f6"
              text="white"
              height="32px"
            />

            <Button
              title="Active"
              backgroundColor="#f3f4f6"
              height="32px"
              color="black"
            />

            <Task
              title="Completed"
              backgroundColor="#f3f4f6"
              color="black"
              height="32px"
            />
          </div>
          <div className="px-4">
            {data.map((el, index) => {
              return (
                <Button
                  key={index}
                  isCompleted={el.isCompleted}
                  title={el.dataName}
                />
              );
            })}
          </div>
          <div className="flex justify-between px-[20px]">
            <div className="text-[#6b7280]">1 of 2 tasks completed</div>
            <div className="text-[#ef4444]">Clear completed</div>
          </div>
          <div>
            <div className="text-[12px] flex justify-center p-1 mt-10">
              <p className="text-gray-400">Powered by</p>
              <a className="text-blue-500">Pinecone academy</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
