import { draftMode } from "next/headers";
import { lazy, Suspense } from "react";
// ����� ���� ��� Client ��� ��� ������
const LazyOptimisticSortOrder = lazy(
  () => import("./OptimisticSortOrder.client"),
);
export async function OptimisticSortOrder(props: any) {
  const { children, id, path } = props;
  // ��� �� ���� ID ������ϡ ���� ������� ������ �����
  if (!id) {
    return children;
  }
  // ���� �� ��� �� ��� �������� (Draft Mode)�
  const { isEnabled } = await draftMode();
  // ��� �� ��� �� ��� �������ɡ �� ���� �� ��� ����� ����� ������� ������
  if (!isEnabled) {
    return children;
  }
  return (
    <Suspense fallback={children}>
      <LazyOptimisticSortOrder id={id} path={path}>
        {children}
      </LazyOptimisticSortOrder>
    </Suspense>
  );
}
