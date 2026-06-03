const validateCreateNote = (req, res, next) => {
    const {title, content} = req.body;
    const titleValue = title?.trim();
    const contentValue = content?.trim();
    if(!titleValue || !contentValue)
    {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    if(titleValue.length < 3)
    {
        return res.status(400).json({
            success: false,
            message: "Title must be at least 3 characters long"
        });
    }

    if(contentValue.length < 10)
    {
        return res.status(400).json({
            success: false,
            message: "Content must be at least 10 characters long"
        });
    }

    req.body.title = titleValue;
    req.body.content = contentValue;

    next();
}
export default validateCreateNote;