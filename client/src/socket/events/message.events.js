import { addNewMessage, selectChat } from "@/store/slices/chatSlice";

export const registerMessageEvents = function (socket, dispatch) {
  socket.on("message.new", (data) => {
    console.log("🟢 New msg recived", data);

    const message = {
      id: data.message.id,
      chat_id: data.message.chat_id,
      sender_id: data.message.sender_id,
      text_content: data.message.text_content,
      sent_at: data.message.sent_at,
      type: data.message.type,
      file_url: data.message.file_url,
      is_deleted: data.message.is_deleted,
      edited_at: data.message.edited_at,
      sender: data.message.sender,
    };

    console.log({ chatId: data.message.chat_id, user: data.message.sender });

    dispatch(addNewMessage(message));

    // dispatch(
    //   selectChat({
    //     chatId: data.message.chat_id,
    //     user: data.message.sender,
    //   }),
    // );
    // dispatch(getMessagesThunk(data.message.chat_id));
  });
};
