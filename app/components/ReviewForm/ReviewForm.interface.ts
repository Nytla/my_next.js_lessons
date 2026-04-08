export interface IReviewForm {
    className?: string;
    review_name: string;
    review_title: string;
    review_description: string;
    rating: number;
}

export interface IReviewSendResponce {
    message: string;
}