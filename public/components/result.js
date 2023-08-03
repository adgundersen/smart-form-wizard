const Result =
{
	props: ["form"],

	setup(props)
	{
		return { };
	},

	template: `
		<div>

			Result!

		</div>
	`
}

export default Result;




/*

Takes in data from the form and displays it.

Of course, all forms will have a different algo to process their data.

So each form can supply it's own algo.

But algos are required to return an int.

So the results page can render that int in it's own way.

*/
