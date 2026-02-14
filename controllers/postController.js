import Post from "../models/post.js";


//Create Post
export const createPost = async (req, res) => {
    try{
        const {title, content} = req.body;
        const post = await Post.create({
            title,
            content,
            user: req.user._id,
        });
        res.status(201).json({
            success: true,
            message: "Post created successfully",
            data: post,
        });
    }
    catch(error){
       res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error.message
       })
    }
}

//Get My Posts
export const getMyPost = async (req, res) => {
    try{
        const post = await Post.find({user:req.user._id}).populate("user", "name email");
        res.status(200).json({
            success: true,
            count: post.length,
            message: "Posts fetched successfully",
            data: post,
        });

    }
    catch(error){
        res.status(500).json({
         success: false,
         message: "Internal Server Error",
         error: error.message
        })

    }

}

//update Post
export const updatePost = async (req, res) => {
    try{
        const {title, content} = req.body;
        const post = await Post.findById(req.params.id);    
        if(!post){
            return res.status(404).json({
                success: false,
                message: "Post not found"
            })
        }
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(401).json({
                success: false,
                message: "You are not authorized to update this post"
            })
        }
        post.title = title || post.title;
        post.content = content || post.content;
        const updatedPost = await post.save();
        res.status(200).json({
            success: true,
            message: "Post updated successfully",
            data: updatedPost,
        });
    }
    catch(error){
        res.status(500).json({
         success: false,
         message: "Internal Server Error",
         error: error.message
        })

    }
}

//delete Post
export const deletePost = async (req, res) => {
    try{
        const post = await Post.findById(req.params.id);
        if(!post){
            return res.status(404).json({
                success: false,
                message: "Post not found"
            })
        }
        if(post.user.toString() !== req.user._id.toString()){
            return res.status(401).json({
                success: false,
                message: "You are not authorized to delete this post"
            })
        }
        await Post.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success: true,  
            message: "Post deleted successfully",
        });
    }
    catch(error){
        res.status(500).json({
         success: false,
         message: "Internal Server Error",
         error: error.message
        })
    }
}