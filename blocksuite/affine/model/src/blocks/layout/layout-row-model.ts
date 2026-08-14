import {
  BlockModel,
  BlockSchemaExtension,
  defineBlockSchema,
} from '@blocksuite/store';

export const LayoutRowBlockSchema = defineBlockSchema({
  flavour: 'affine:layout-row',
  props: (): Props => ({
    columns: 2,
  }),
  metadata: {
    version: 1,
    role: 'content',
    children: ['affine:layout-column'],
  },
  toModel: () => new LayoutRowBlockModel(),
});

type Props = {
  columns: number;
};

export class LayoutRowBlockModel extends BlockModel<Props> {}

export const LayoutRowBlockSchemaExtension =
  BlockSchemaExtension(LayoutRowBlockSchema);
