import { NewFinanceData } from "@/types";
import ConsensusTarget from "./ConsensusTarget";

export default function AnalysisConsensusTarget({ className, data, isLoading }: { className: string, data: NewFinanceData, isLoading: boolean }) {

    if (!data.consensus_target) return null;

    return (
        <div className={`${className} relative bg-[#0d1f34] rounded-[12px] p-[20px] overflow-y-auto`}>
            <ConsensusTarget data={data.consensus_target} isLoading={isLoading} />
        </div>
    );
}
