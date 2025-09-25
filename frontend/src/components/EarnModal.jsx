import React, { useEffect, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { useForm } from "react-hook-form";

const EarnModal = ({
  callmodal,
  setCallModal,
  addbtncall,
  updatebtncall,
  fetch_data,
  demo,
  earn_id,
}) => {
  const token = JSON.parse(localStorage.getItem("token"));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [emojiactive, setEmojiActive] = useState(false);
  const [selectemoji, setSelectEmoji] = useState("");

  useEffect(() => {
    if (demo) {
      reset({
        earn_id: demo._id || "",
        earn_name: demo.earn_name || "",
        earn_amount: demo.earn_amount || 0,
        earn_date: demo.earn_date
          ? new Date(demo.earn_date).toISOString().split("T")[0]
          : "",
        earn_icon: demo.earn_icon || "",
      });
      setSelectEmoji(demo.earn_icon || "");
    } else {
      reset({
        earn_id: "",
        earn_name: "",
        earn_amount: 0,
        earn_date: "",
        earn_icon: "",
      });
      setSelectEmoji("");
    }
  }, [demo, reset]);

  const handleModal = () => {
    setCallModal(!callmodal);
  };

  const add_earning = async (data) => {
    data.earn_icon = selectemoji;
    try {
      const res = await fetch("http://localhost:4003/user/add_earning", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });
      await res.json();
      fetch_data();
      handleModal();
      reset();
      setSelectEmoji("");
    } catch (err) {
      console.error(err);
    }
  };

  const update_earning = async (data) => {
    data.earn_icon = selectemoji;
    try {
      const res = await fetch(
        `http://localhost:4003/user/update_earning/${earn_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(data),
        }
      );
      await res.json();
      fetch_data();
      handleModal();
      reset();
      setSelectEmoji("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      {(addbtncall || updatebtncall) && (
        <div className="flex flex-col items-center gap-6 bg-white text-gray-800 w-2/3 h-[70%] absolute border border-gray-600 rounded-lg md:top-30 left-30 z-50">
          <div className="mt-4 flex justify-evenly">
            <h1 className="text-xl text-teal-500">
              {addbtncall ? "Add Earning" : "Edit Earning"}
            </h1>
          </div>

          <form
            onSubmit={handleSubmit(addbtncall ? add_earning : update_earning)}
            className="flex flex-col items-center w-full"
          >
            <div className="border-2 border-gray-400 w-4/5 rounded-sm mt-3">
              <input
                {...register("earn_name", { required: "Name is Required" })}
                type="text"
                placeholder="Enter Earning Name"
                className="w-full h-full p-2 focus:outline-teal-500"
              />
              {errors.earn_name && (
                <p className="text-red-500 text-lg">
                  {errors.earn_name.message}
                </p>
              )}
            </div>

            <div className="border-2 border-gray-400 w-4/5 rounded-sm mt-3">
              <input
                {...register("earn_amount", { required: "Amount is Required" })}
                type="number"
                placeholder="Enter Earning Amount"
                className="w-full h-full p-2 focus:outline-teal-500"
              />
              {errors.earn_amount && (
                <p className="text-red-500 text-lg">
                  {errors.earn_amount.message}
                </p>
              )}
            </div>

            <div className="border-2 border-gray-400 w-4/5 rounded-sm mt-3">
              <input
                {...register("earn_date", { required: "Date is Required" })}
                type="date"
                className="w-full h-full p-2 focus:outline-teal-500"
              />
              {errors.earn_date && (
                <p className="text-red-500 text-lg">
                  {errors.earn_date.message}
                </p>
              )}
            </div>

            <div className="border-2 border-gray-400 w-4/5 rounded-sm mt-3 flex justify-between items-center p-2">
              <span className="text-2xl">{selectemoji}</span>
              <button
                type="button"
                onClick={() => setEmojiActive(!emojiactive)}
                className="border px-2 py-1 rounded-md text-gray-700"
              >
                {emojiactive ? "Close" : "Pick Emoji"}
              </button>
            </div>
            {emojiactive && (
              <EmojiPicker
                onEmojiClick={(emojiData) =>
                  setSelectEmoji(emojiData.emoji)
                }
              />
            )}

            <div className="flex gap-4 mt-6">
              <button
                type="submit"
                className="px-6 py-2 bg-teal-500 text-white rounded-lg"
              >
                {addbtncall ? "Add" : "Update"}
              </button>
              <button
                type="button"
                onClick={handleModal}
                className="px-6 py-2 bg-gray-400 text-white rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default EarnModal;
