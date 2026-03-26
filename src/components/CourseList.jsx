export const CourseList = (props) => {
	return (
		<ul className="course-objs-list">
			{props.goals.map((goal) => {
				return <li key={goal.id}>{goal.text}</li>;
			})}
		</ul>
	);
};
