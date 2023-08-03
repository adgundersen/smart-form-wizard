import { psychForm } from "../assets/forms.js";

import Form from "./form.js";
import Result from "./result.js";

const Main = 
{
	components: {
		Form
	},

	setup()
	{
		const state = Vue.ref(0);
		const results = Vue.ref({});

		function showForm() {
			state.value = 1;
		}

		function submitForm(data) {
			results.value = data;
			state.value = 2;
		}

		return { psychForm, state, showForm, results };
	},

	template: `
		<div>

			<div v-if="state == 0">

				<button @click="showForm">

					Start

				</button>

			</div>

			<Form v-else-if="state == 1" :form="psychForm" :cb="submitForm"/>

			<Result v-else :data="results" />

		</div>
	`
}

export default Main;

/*

Notes...

*/
