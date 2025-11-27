const InputField = ({ text, handleInput, handleSubmit }) => {
  const handleClick = () => {
    if (text.trim().length === 0) {
      // alert('Ошибка! Введите текст.')
      return // ⛔ Остановка выполнения, если инпут пустой
    }
    handleSubmit() // ✅ Если текст не пустой, вызываем функцию
  }

  return (
    <label>
      <input
        type='text'
        value={text}
        onChange={(e) => handleInput(e.target.value)}
      />
      <button onClick={handleClick}>Add todo</button>
    </label>
  )
}

export default InputField
