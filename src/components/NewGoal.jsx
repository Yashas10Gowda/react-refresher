import { useState } from 'react';

export const NewGoal = (props) => {
	let [enteredText, setEnteredText] = useState('');

	const addGoalHandler = (event) => {
		event.preventDefault();
		props.onAddGoal({
			id: Math.random().toString(),
			text: enteredText,
		});

		setEnteredText('');
	};

	const onInputChangeHandler = (event) => {
		setEnteredText(event.target.value);
	};

	return (
		<form onSubmit={addGoalHandler}>
			<input type="text" value={enteredText} onChange={onInputChangeHandler} />
			<button type="submit">Add Goal</button>
		</form>
	);
};
