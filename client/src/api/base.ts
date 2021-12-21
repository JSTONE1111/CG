import axios from "axios";
import { env } from 'env';

const CORE_API_URL = env.REACT_APP_API_URL;
console.log("🚀 ~ file: base.ts ~ line 4 ~ CORE_API_URL", CORE_API_URL)

const httpRequest = axios.create({
	baseURL: CORE_API_URL,
});

type Query = string;
type Path = string;
type Body = {};

const _getRequest = (query: Query) =>
	() => httpRequest.get(query);
const _postRequest = (path: Path, body: Body) =>
	() => httpRequest.post(path, body);

export const getRequest = (query: Query) =>
	ErrorHandler(_getRequest(query));
export const postRequest = (path: Path, body: Body) =>
	ErrorHandler(_postRequest(path, body));

const ErrorHandler = async (requestHandler: Function) => {
	try {
		const response = await requestHandler();
		return response;
	} catch (err: any) {
    console.log("Errors In Http Request: ", err?.response?.data?.errors)
		const readbleError = err?.toJSON().message;
		console.log(`Errors Message: ${readbleError}`);
		return readbleError;
	}
};
