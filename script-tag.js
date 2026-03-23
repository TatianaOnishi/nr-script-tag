import axios from "axios";

const entityGuid = [
	"" // entity guid da APM
];

// Só se é possível adicionar uma tag
const tag = "Responsável";

const apiKey = "";
const url_nrApi = "https://api.newrelic.com/graphql";

const _QueryMutationTag = `
mutation {
  taggingAddTagsToEntity(
    guid: "{0}"
    tags: { key: "NOME_KEY", values: "{1}" }
  ) {
    errors {
      message
      type
    }
  }
}
`;

async function ScriptTag({ guid, apiKey }) {
  try {
    const tempUrl = _QueryMutationTag
      .replace("{0}", guid)
      .replace("{1}", tag);

    console.log("QUERY GERADA →\n", tempUrl);
    console.log("Rodando para →", guid, "\n");

    const result = await axios.post(
      url_nrApi,
      { query: tempUrl },
      { headers: { "content-type": "application/json", "API-Key": apiKey } }
    );

    return result.data;
  } catch (err) {
    console.log("ERRO → ", err);
  }
}

// Loop 
(async () => {
  for (const guid of entityGuid) {
    const res = await ScriptTag({ guid, apiKey });
    console.log("RESULTADO →", res);
  }
})();
