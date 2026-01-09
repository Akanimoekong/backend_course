const register = async (req, res) => {
    res.json({ message: 'It Works!' });
}; 

const login = async (req, res) => {
    res.json({ message: 'post!' });
}; 


export { register, login };