import {LangString} from "./model";
import {useAsync} from "@moodle/lms/block_coursefeedback/util";
import {loadAmdModule} from "@moodle/lms/block_coursefeedback/amd";

type Props = LangString | (Omit<LangString, "component"> & { component?: undefined })

export default function LangStr({identifier, component = "core", a}: Props) {
    return useAsync(
        `${identifier}, ${component}`,
        () => loadAmdModule("core/str")
            .then(({getString}) => getString(identifier, component, a))
    );
}