import * as Catalog from "../models/catalog.model.js";

export const list = (resource, isAdmin) => async (req, res) => {
  res.json(await Catalog.list(resource, req.valid?.query, isAdmin));
};
export const detail = (resource, isAdmin) => async (req, res) => {
  res.json(await Catalog.find(resource, req.valid.params.id, isAdmin));
};
export const create = (resource) => async (req, res) => {
  res.status(201).json(await Catalog.save(resource, req.valid.body));
};
export const update = (resource) => async (req, res) => {
  res.json(await Catalog.save(resource, req.valid.body, req.valid.params.id));
};
export const remove = (resource) => async (req, res) => {
  await Catalog.remove(resource, req.valid.params.id);
  res.status(204).end();
};
