"use client";

import { decrement, increment } from "@/lib/features/counterSlice";
import { useAppDispatch, useAppSelector } from "@/lib/redux/hooks";

export default function CouterPage() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  return (
    <div className="flex flex-col items-center justify-center gap-8 h-screen">
      <h1>Counter: {count}</h1>
      <div className="flex justify-center items-center gap-4">
        <button type="button" onClick={() => dispatch(increment())}>
          Increment
        </button>
        <button type="button" onClick={() => dispatch(decrement())}>
          Decrement
        </button>
      </div>
    </div>
  );
}
