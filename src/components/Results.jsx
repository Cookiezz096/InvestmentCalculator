import { calculateInvestmentResults } from '../utils/investment.js';

export default function Results(props) {
    const input = props.Input ?? props.input ?? props;
    const resultsData = calculateInvestmentResults(input);

    console.log(resultsData);
    return (
        <div>
            <h2>Results</h2>
            <pre>{JSON.stringify(resultsData, null, 2)}</pre>
        </div>
    );
}