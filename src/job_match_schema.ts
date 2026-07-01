//The result schema that google gemini will use

export const job_match_json_schema= {
  type: "object",
  properties: {
    match_score: {
      type: "integer",
      description: "How strong of a match you are for the job.",
      minimum: 0,
      maximum: 100,
    },
    positives: {
      type: "string",
      description: "Reasons why you are a good match for the job.",
    },
    areas_to_improve: {
      type: "string",
      description: "Areas to improve on to become a better fit for the job.",
    },
  },
  required: ["match_score", "positives", "areas_to_improve"],
};