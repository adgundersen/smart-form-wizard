import Range from "./range.js";

const Step =
{
	props: ["prompt", "fields"],

	components: {
		Range
	},

	setup(props)
	{
		return { };
	},

	template: `
		<div>

			<h4>{{ prompt }}</h4>

			<div v-for="field in fields">

				<Range :field="field" />

			</div>

		</div>
	`
}

export default Step;
