import './App.css';
import { CourseList } from './components/CourseList';
import { NewGoal } from './components/NewGoal';
import { useState } from 'react';

export const App = () => {
	const [courseGoals, setCourseGoals] = useState([
		{
			id: 'cg1',
			text: `Lorem ipsum, dolor sit amet consectetur adipisicing elit. Tenetur,
				accusamus odio! Aspernatur cumque velit assumenda.`,
		},
		{
			id: 'cg2',
			text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis
				excepturi, eligendi molestias in quaerat ducimus qui.`,
		},
		{
			id: 'cg3',
			text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore omnis
				minus officia quibusdam eum, sit cupiditate sequi.`,
		},
	]);

	const onAddGoalHandler = (newGoal) => {
		setCourseGoals((previousGoals) => {
			return previousGoals.concat(newGoal);
		});
	};

	return (
		<div className="container">
			<h2 className="course-objs">Course Objectives</h2>
			<NewGoal onAddGoal={onAddGoalHandler} />
			<CourseList goals={courseGoals} />
		</div>
	);
};
