const supabase = require('../config/supabaseClient');

exports.addTodo = async (req, res) => {
  const { title, description, userId } = req.body;

  if (!title || !userId) {
    return res.status(400).json({ message: 'Title and userId required' });
  }

  const { data, error } = await supabase
    .from('todos')
    .insert([{ title, description, user_id: userId }])
    .select();

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.status(201).json(data[0]);
};

exports.getUserTodos = async (req, res) => {
  const { userId } = req.params;

  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .eq('user_id', userId);

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json(data);
};

exports.updateTodo = async (req, res) => {
  const { todoId } = req.params;
  const updates = req.body;

  const { data, error } = await supabase
    .from('todos')
    .update(updates)
    .eq('id', todoId)
    .select();

  if (error || data.length === 0) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.json(data[0]);
};

exports.deleteTodo = async (req, res) => {
  const { todoId } = req.params;

  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', todoId);

  if (error) {
    return res.status(400).json({ message: error.message });
  }

  res.json({ message: 'Todo deleted' });
};