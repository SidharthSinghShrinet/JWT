import blogCollection from "../models/blog.model";
import expressAsyncHandler from "express-async-handler";
import ApiResponse from "../utils/ApiResponse.utils";
import ErrorHandler from "../utils/ErrorHandler.utils";

const createBlog = expressAsyncHandler(async (req, res, next) => {
  const author = req.user._id;
  const { title, description } = req.body;
  const newBlog = await blogCollection.create({ title, description, author });
  new ApiResponse(201, true, "Blog created successfully", newBlog).send(res);
});

export { createBlog };
