import * as SC from "./style";

interface DataBoxProps {
    label: string;
    value: string;
    fullWidth?: boolean;
    tooltip?: string;
    unit?: string;
    toEpochValue?: number;
}

const secondsToDhm = (to: number, from: number = Math.floor(Date.now() / 1000)) => { // TODO: move to utils
    const seconds = to - from;
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor(seconds % (3600 * 24) / 3600);
    const m = Math.floor(seconds % 3600 / 60);

    if (seconds <= 0) {
        return `Deadline is over`;
    }

    return `${d}d : ${h}h : ${m}m`;
}

const DataBox = (props: DataBoxProps) => {
    const {label, value, fullWidth, tooltip, unit, toEpochValue} = props;

    return (
        <SC.DataBox fullWidth={fullWidth}>
            {label}{tooltip}
            <br/>
            {toEpochValue ? secondsToDhm(toEpochValue)
                : unit ? `${value} ${unit}`
                : `${value}`
            }
        </SC.DataBox>
    );
};

export default DataBox;