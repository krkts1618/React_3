export default function Button({ dice, isHeld, hold, id }) {
  console.log(dice, isHeld);
  return (
    <button
      onClick={() => hold(id)}
      className={` border w-15 h-15 rounded-2xl text-[1.5rem] font-bold font-[inter,sans] shadow-[-0px_1px_3px_0.1px_gray] ${isHeld === true ? "bg-green-400" : "bg-white"}`}
    >
      {dice}
    </button>
  );
}
