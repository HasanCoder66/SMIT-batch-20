const successResponse = (
  statusCode,
  status,
  message,
  data = undefined,
  token = null,
  res,
) => {
  return res.status(statusCode).json({
    status: status,
    message: message,
    data: data,
    token: token,
  });
};


export default successResponse