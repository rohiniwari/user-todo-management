const supabase = require('../config/supabaseClient');
const bcrypt = require('bcryptjs');

exports.signupUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const { data, error } = await supabase
    .from('users')
    .insert([{ name, email, password: hashedPassword }])
    .select();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.status(201).json(data[0]);
};

exports.deleteUser = async (req, res) => {
  const { userId } = req.params;

  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', userId);

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json({ message: 'User and related todos deleted (cascade)' });
};