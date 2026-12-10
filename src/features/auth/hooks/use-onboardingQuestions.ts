import { useQuery } from "@tanstack/react-query";
import { getOnboardingQuestions } from "../api/get-onboarding-questions";

export function useOnboardingQuestions(){
    const onboardingQuestions = useQuery({
        queryKey:["onboardingQuestions"],
        queryFn:getOnboardingQuestions
    })
    return onboardingQuestions
}