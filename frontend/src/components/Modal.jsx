import React, { useEffect, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { useForm } from "react-hook-form";

const Modal = ({
  callmodal,
  setCallModal,
  addbtncall,
  updatebtncall,
  fetch_data,
  demo,
  exp_id,
}) => {
  const token = JSON.parse(localStorage.getItem("token"));

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    getValues,
    formState: { errors },
  } = useForm();

  const [emojiactive, setEmojiActive] = useState(false);
  const [selectemoji, setSelectEmoji] = useState("");


  useEffect(() => {
    if (demo) {
      reset({
        exp_id: demo._id || "",
        exp_name: demo.exp_name || "",
        exp_amount: demo.exp_amount || 0,
        exp_date: demo.exp_date
          ? new Date(demo.exp_date).toISOString().split("T")[0]
          : "",
        exp_icon: demo.exp_icon || "",
      });
      setSelectEmoji(demo.exp_icon || "");
    } else {
      reset({
        exp_id: "",
        exp_name: "",
        exp_amount: 0,
        exp_date: "",
        exp_icon: "",
      });
      setSelectEmoji("");
    }
  }, [demo, reset]);

  const handleModal = () => {
    setCallModal(!callmodal);
  };

  const add_exp = async (data) => {
    data.exp_icon = selectemoji;
    try {
      const res = await fetch(`http://localhost:4003/user/expenses_add`, {
        method: "PUT",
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

  const update_exp = async (data) => {
    data.exp_icon = selectemoji;
    try {
      const res = await fetch(
        `http://localhost:4003/user/expenses_update/${exp_id}`,
        {
          method: "PATCH",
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
        <div className="flex flex-col items-center gap-6 bg-white text-gray-800 w-2/3 h-[70%] absolute z-40 border border-gray-600 rounded-lg md:top-30 left-30 ">
          <div className="add-picker-heading mt-4 flex justify-evenly">
            <h1 className="text-xl text-teal-500">
              {addbtncall ? "Add Expenses" : "Edit Expenses"}
            </h1>
          </div>

          {/* Expense Name */}
          <div className="input-task border-2 border-gray-400 w-4/5 rounded-sm mt-3">
            <input
              {...register("exp_name", { required: "Mention Task is Required" })}
              type="text"
              placeholder="Enter Task"
              className="w-full h-full p-2 focus:outline-teal-500"
            />
            {errors.exp_name && (
              <p className="text-red-500 text-lg">{errors.exp_name.message}</p>
            )}
          </div>


          <div className="input-amount border-2 border-gray-400 w-4/5 rounded-sm mt-3">
            <input
              {...register("exp_amount", { required: "Mention Amount is Required" })}
              type="text"
              placeholder="Enter Amount"
              className="w-full h-full p-2 focus:outline-teal-500"
            />
            {errors.exp_amount && (
              <p className="text-red-500 text-lg">{errors.exp_amount.message}</p>
            )}
          </div>


          <div className="input-date border-2 border-gray-400 w-4/5 rounded-sm mt-3">
            <input
              {...register("exp_date", { required: "Mention Date is Required" })}
              type="date"
              className="w-full h-full p-2 text-gray-400 focus:outline-teal-500"
            />
            {errors.exp_date && (
              <p className="text-red-500 text-lg">{errors.exp_date.message}</p>
            )}
          </div>

          <div className="input-icon border-2 border-gray-400 w-4/5 rounded-sm mt-3">
            <input
              {...register("exp_icon")}
              type="text"
              placeholder="Select Emoji"
              className="w-full h-full p-2 focus:outline-teal-500"
              onClick={() => setEmojiActive(!emojiactive)}
              value={selectemoji}
              readOnly
            />
          </div>


          <div className="flex gap-5">
            <button
              className="border-2 border-teal-300 p-2 rounded-lg"
              onClick={handleSubmit(addbtncall ? add_exp : update_exp)}
            >
              {addbtncall ? "Add Expenses" : "Edit Expenses"}
            </button>
            <button
              className="border-2 border-teal-300 p-2 rounded-lg"
              onClick={handleModal}
            >
              Cancel
            </button>
          </div>


          <div className="relative z-10">
            {emojiactive && (
              <EmojiPicker
                emojiStyle={"apple"}
                className="absolute z-20 -top-100 left-40"
                onEmojiClick={(emoji) => {
                  setSelectEmoji(emoji.emoji);
                  setValue("exp_icon", emoji.emoji); 
                  setEmojiActive(false);
                }}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Modal;
