const invoke = async (channel, data) => {
  try {
    return await window.api.invoke(channel, data);
  } catch (error) {
    console.error(`IPC Error [${channel}]:`, error);
    throw error;
  }
};

export default invoke;