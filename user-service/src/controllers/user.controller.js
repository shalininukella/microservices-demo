export const getUserById = (req, res) => {
    const user = {
        id: req.params.id,
        name: "Shalini",
        role: "Developer"
    };

    res.json(user);
};
