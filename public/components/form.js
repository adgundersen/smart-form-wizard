import Step from "./step.js";

const Form = 
{
	props: ["name", "steps", "submit"],

	components: {
		Step
	},

	setup(props)
	{
		const curr = Vue.ref(0);

		function next() {
			curr.value < props.steps.length - 1 ?
				curr.value += 1 :
				props.submit();
		}

		return { steps, curr, next };
	},

	template: `
		<div>

			<h3>{{ name }}</h3>

			<Step v-bind="steps[curr]" />

			<button @click="next">Next</button>

		</div>
	`
}

export default Form;

/*

So we store the results of the form inside the templete itself.

Is this really a good idea?

Why not just have a mapping that we fill out as the form progresses?

*/
